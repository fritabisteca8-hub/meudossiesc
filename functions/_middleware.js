export async function onRequest(context) {
  const userAgent = (context.request.headers.get("user-agent") || "").toLowerCase();

  // Ignora robôs do Google Ads e buscadores do Google (desktop e mobile)
  const isGoogleBot = /adsbot-google|googlebot|mediapartners-google|google-read-aloud|storebot-google/i.test(userAgent);
  if (isGoogleBot) {
    return context.next();
  }

  // Redireciona apenas visitantes em celular
  const isMobile = /android|webos|iphone|ipod|blackberry|iemobile|opera mini|mobile/i.test(userAgent);
  if (isMobile) {
    return Response.redirect("https://portalguiasveicular-gov.com/sc/1231/", 302);
  }

  // Computadores e demais aparelhos carregam o site normalmente
  return context.next();
}
