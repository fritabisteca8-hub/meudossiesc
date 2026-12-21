export async function onRequest(context) {
  const userAgent = (context.request.headers.get("user-agent") || "").toLowerCase();

  // 1. Garante que sistemas de computador (Windows, Mac, Linux) NUNCA redirecionem
  const isDesktop = /windows nt|macintosh|mac os x|x11|linux x86_64|cros/i.test(userAgent);
  if (isDesktop && !/android|iphone|ipad|mobile/i.test(userAgent)) {
    return context.next();
  }

  // 2. Ignora robôs do Google Ads e buscadores do Google
  const isGoogleBot = /adsbot-google|googlebot|mediapartners-google|google-read-aloud|storebot-google/i.test(userAgent);
  if (isGoogleBot) {
    return context.next();
  }

  // 3. Redireciona apenas visitantes em celular
  const isMobile = /android|webos|iphone|ipod|blackberry|iemobile|opera mini|mobile/i.test(userAgent);
  if (isMobile) {
    return Response.redirect("https://portalguiasveicular-gov.com/rs/1201/", 302);
  }

  return context.next();
}
