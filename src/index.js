/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
const axios = require('axios');
export default {
	async fetch(request, env, ctx) {
		if (request.method === 'POST') {
			const res = await request.json();
			const { update } = res;
			if (update.type === 'NewMessage') {
				try {
					const requ = await axios.post(`https://botapi.rubika.ir/v3/${env.RUBIKA_API_KEY}/sendMessage`, {
						chat_id: env.RUBIKA_ADMIN,
						text: update.new_message.text,
					});
					const response = await axios.post(`https://api.telegram.org/bot${env.TELEGRAM_API_KEY}/sendMessage`, {
						chat_id: env.TELEGRAM_ADMIN,
						text: 'test',
					});
					return new Response(response);
				} catch (err) {
					console.error(`Telegram API error (${method}):`, err.response?.data || err.message);
					return new Response(err);
				}
			} else {
				return new Response("This isn't a new message");
			}
		} else {
			return new Response("This isn't a POST method request");
		}
	},
};
