#!/usr/bin/env bash
# Verifica un deploy de la landing. Lo usa el workflow Deploy; también corre a mano
# contra `next start` local.
#
#   deploy/verify.sh <url-base> <produccion|staging>
#
# Staging necesita STAGING_PASSWORD en el entorno.
set -euo pipefail

base="${1%/}"
destino="$2"
# Debe coincidir con site.url en lib/config.ts.
canonical_origin="https://mostrateonline.com.ar"
routes=(/ /biblioteca-templates /templates/profesional /templates/comercio /templates/gastronomia /templates/bienestar /privacidad)
fail=0

auth=()
if [ "$destino" = "staging" ]; then
  : "${STAGING_PASSWORD:?Falta STAGING_PASSWORD}"
  auth=(-u "mostrate:${STAGING_PASSWORD}")
fi

code() { curl -s -o /dev/null -w "%{http_code}" "$@" || true; }

expect() { # expect <código esperado> <descripción> <args de curl...>
  local want="$1" what="$2"; shift 2
  local got; got=$(code "$@")
  if [ "$got" = "$want" ]; then echo "ok   $got  $what"; else echo "FAIL $got  $what (esperaba $want)"; fail=1; fi
}

# El deploy puede tardar unos segundos en responder.
for _ in $(seq 1 12); do
  c=$(code "${auth[@]}" "$base/")
  [ "$c" = "200" ] && break
  sleep 5
done

for r in "${routes[@]}"; do expect 200 "$r" "${auth[@]}" "$base$r"; done
expect 404 "/no-existe" "${auth[@]}" "$base/no-existe"
expect 200 "/robots.txt" "${auth[@]}" "$base/robots.txt"
expect 200 "/sitemap.xml" "${auth[@]}" "$base/sitemap.xml"

robots=$(curl -fsS "${auth[@]}" "$base/robots.txt" || true)
sitemap=$(curl -fsS "${auth[@]}" "$base/sitemap.xml" || true)
if grep -Fq "Sitemap: $canonical_origin/sitemap.xml" <<< "$robots"; then
  echo "ok   robots anuncia el sitemap de producción"
else
  echo "FAIL robots no anuncia el sitemap de producción"; fail=1
fi
for r in "${routes[@]}"; do
  if grep -Fq "<loc>${canonical_origin}${r%/}</loc>" <<< "$sitemap"; then
    echo "ok   sitemap contiene $r"
  else
    echo "FAIL sitemap no contiene $r"; fail=1
  fi
done
for r in "${routes[@]}"; do
  page=$(curl -fsS "${auth[@]}" "$base$r" || true)
  canonical="${canonical_origin}${r%/}"
  if grep -Fq "rel=\"canonical\" href=\"$canonical\"" <<< "$page"; then
    echo "ok   canonical $r"
  else
    echo "FAIL falta canonical para $r"; fail=1
  fi
done

# Una imagen de next/image de la biblioteca (la portada las carga en el cliente): tiene
# que llegar como imagen. En producción pasa por /_next/image; en staging va directo.
img=$(curl -s "${auth[@]}" "$base/biblioteca-templates" | grep -oE '<img[^>]* src="/[^"]+"' | head -1 | sed -E 's/.* src="([^"]+)"/\1/; s/&amp;/\&/g' || true)
if [ -z "$img" ]; then
  echo "FAIL no encontré ninguna <img> en /biblioteca-templates"; fail=1
else
  img_url="$base$img"
  type=$(curl -s -o /dev/null -w "%{http_code} %{content_type}" "${auth[@]}" "$img_url" || true)
  case "$type" in
    "200 image/"*) echo "ok   $type  $img" ;;
    *) echo "FAIL $type  $img (esperaba 200 image/*)"; fail=1 ;;
  esac
fi

# La vista previa del hero (portada): las capturas van en un <source srcset> que el
# navegador elige en escritorio. Tiene que tener una URL real y llegar como imagen.
hero=$(curl -s "${auth[@]}" "$base/" | grep -oE '<source[^>]* [sS]rc[sS]et="[^"]+"' | head -1 | sed -E 's/.* [sS]rc[sS]et="([^" ]+).*/\1/; s/&amp;/\&/g' || true)
case "$hero" in
  /*)
    type=$(curl -s -o /dev/null -w "%{http_code} %{content_type}" "${auth[@]}" "$base$hero" || true)
    case "$type" in
      "200 image/"*) echo "ok   $type  hero $hero" ;;
      *) echo "FAIL $type  hero $hero (esperaba 200 image/*)"; fail=1 ;;
    esac ;;
  *) echo "FAIL la vista previa del hero no tiene imagen (<source srcset> vacío)"; fail=1 ;;
esac

if [ "$destino" = "staging" ]; then
  expect 401 "/ sin contraseña" "$base/"
  expect 401 "/templates/comercio sin contraseña" "$base/templates/comercio"
  expect 401 "/ con contraseña incorrecta" -u "x:no-es-la-contraseña" "$base/"
  [ -n "${img:-}" ] && expect 401 "imagen sin contraseña" "$img_url"
  # El valor exacto es el nuestro: Vercel agrega "noindex" solo en las URLs *.vercel.app,
  # y eso no puede hacer pasar el chequeo.
  for r in / /biblioteca-templates; do
    if curl -sI "${auth[@]}" "$base$r" | grep -qi '^x-robots-tag: noindex, nofollow'; then
      echo "ok   noindex  $r"
    else
      echo "FAIL falta X-Robots-Tag: noindex, nofollow en $r"; fail=1
    fi
  done
fi

exit "$fail"
