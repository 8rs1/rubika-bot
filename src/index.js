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
				const req = await axios.post(`https://botapi.rubika.ir/v3/${env.RUBIKA_API_KEY}/sendMessage`, {
					chat_id: env.RUBIKA_ADMIN,
					text: update.new_message.text,
				});
				return new Response(JSON.stringify(req));
			}
		}
	},
};
