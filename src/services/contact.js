// Web3Forms access keys are public form identifiers, not private API credentials.
export async function sendContactMessage(fields, accessKey, signal) {
  if (!accessKey?.trim()) throw new Error('Contact delivery is not configured. Please use the email link instead.')

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey.trim(),
      name: fields.name,
      email: fields.email,
      subject: fields.subject,
      message: fields.message,
      from_name: 'Eav Phearom Portfolio',
    }),
    signal,
  })
  const result = await response.json()
  if (!response.ok || result.success !== true) {
    throw new Error(response.status === 429
      ? 'The contact service is temporarily unavailable. Please use the email link instead.'
      : 'The contact service did not accept your message. Please try again or use the email link.')
  }
}
