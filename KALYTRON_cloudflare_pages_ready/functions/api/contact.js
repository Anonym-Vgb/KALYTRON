const json = (data, status=200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});
export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL || !env.FROM_EMAIL) {
    return json({ error: "Le formulaire n'est pas encore activé. La configuration du service e-mail est nécessaire." }, 503);
  }
  let data;
  try { data = await request.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  if (data.website) return json({ ok: true });
  const kind = data.kind === "formation" ? "Demande de formation" : "Demande de contact";
  const name = String(data.name || "").trim().slice(0,100);
  const email = String(data.email || "").trim().slice(0,160);
  const message = String(data.message || "").trim().slice(0,3000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Nom ou adresse e-mail invalide." }, 400);
  if (message.length < 10) return json({ error: "Le message doit contenir au moins 10 caractères." }, 400);
  const fields = Object.entries(data).filter(([k]) => !["website","consent","email","name","message"].includes(k))
    .map(([k,v]) => `${k}: ${String(v).slice(0,1000)}`).join("\n");
  const body = `${kind}\n\nNom : ${name}\nE-mail : ${email}\n${fields}\n\nMessage :\n${message}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.FROM_EMAIL, to: [env.CONTACT_EMAIL], reply_to: email,
      subject: `[KALYTRON] ${kind} — ${name}`, text: body })
  });
  if (!response.ok) return json({ error: "L'envoi a échoué. Réessayez plus tard." }, 502);
  return json({ ok: true });
}
