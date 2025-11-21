import axios from 'axios'

const RETELL_API_KEY = process.env.RETELL_API_KEY
const RETELL_AGENT_ID = process.env.RETELL_AGENT_ID

export async function createWebCall() {
  try {
    const response = await axios.post(
      'https://api.retellai.com/v2/create-web-call',
      {
        agent_id: RETELL_AGENT_ID,
      },
      {
        headers: {
          'Authorization': `Bearer ${RETELL_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    )
    
    return {
      callId: response.data.call_id,
      accessToken: response.data.access_token,
    }
  } catch (error) {
    console.error('Error creating web call:', error)
    throw new Error('Failed to create web call')
  }
}
