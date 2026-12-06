import { auditEmail } from '@emailens/engine'

export const minimumScore = 95

export async function checkEmailQuality(html) {
  const { compatibility } = await auditEmail(html, { targetingPolicy: 'strict' })
  const scores = Object.entries(compatibility.scores)
  if (!scores.length) throw new Error('O Emailens não retornou notas por cliente de e-mail')

  return {
    clients: scores.length,
    lowestScore: Math.min(...scores.map(([, result]) => result.score)),
    failures: scores
      .filter(([, result]) => !Number.isFinite(result.score) || result.score < minimumScore)
      .map(([client, result]) => `${client}: ${result.score}/100`),
  }
}
