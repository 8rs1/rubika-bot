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
const ADMIN = 'b0IJLyY0R8M0102f602cd6e32747bf04';
const TOKEN = 'GFCIC0SKJMWXHKKDGGNPHDGIPTDFVQIBGNRZDAFUZTLJMUWKAMWRVTYYSHNAOMRM';
export default {
	async fetch(request, env, ctx) {
		const req = await request.json();
		await axios.post(`https://botapi.rubika.ir/v3/${TOKEN}/sendMessage`, {
			chat_id: ADMIN,
			text: JSON.stringify(req, null, 2),
		});
		return new Response(JSON.stringify(req));
		if (req.method == 'POST') {
			return new Response('post req sent');
		} else {
			const res = {
				text: 'OK',
			};
			return new Response(JSON.stringify(res));
		}
	},
};
