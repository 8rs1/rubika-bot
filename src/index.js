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
			let res = await request.json();
			// if receive a message from Rubika
			if (res.update.type === 'NewMessage') {
				try {
					const getChat = await axios.post(`https://botapi.rubika.ir/v3/${env.RUBIKA_API_KEY}/getChat`, {
						chat_id: res.update.chat_id,
					});
					const isUser = getChat.data.data.chat.chat_type === 'User' ? true : false;
					const req = await axios.post(`https://api.telegram.org/bot${env.TELEGRAM_API_KEY}/sendMessage`, {
						chat_id: env.TELEGRAM_ADMIN,
						// text: `You have a new message from Rubika:\nchat id: ${res.update.chat_id}\nchat type: ${getChat.data.data.chat.chat_type}\n${isUser && `User firstname: ${getChat.data.data.chat.first_name}\nUser ID: https://rubika.ir/${getChat.data.data.chat.username}/\n`}Message:\n${res.update.new_message.text}`,
						text: res.update,
					});
					// const req = await axios.post(`https://api.telegram.org/bot${env.TELEGRAM_API_KEY}/sendMessage`, {
					// 	chat_id: env.TELEGRAM_ADMIN,
					// 	text: JSON.stringify(res.update, null, 2),
					// });
					if (req.data.ok) {
						const response = await rubikaSendMessage(env.RUBIKA_API_KEY, res.update.chat_id, 'پیام با موفقیت ارسال شد', {
							reply_to_message_id: res.update.new_message.message_id,
						});
					}
					return new Response(JSON.stringify(response, null, 2));
				} catch (err) {
					return new Response(`Telegram API error:`, err.response?.data || err.message);
				}
				// if recieve a message from Telegram
			} else if (res.message) {
				const rubikreq = await rubikaSendMessage(env.RUBIKA_API_KEY, env.RUBIKA_ADMIN, res.message.text);
				return new Response(JSON.stringify(rubikreq.data, null, 2));
			} else {
				return new Response("This isn't a message");
			}
		} else {
			return new Response("This isn't a POST method request");
		}
	},
};

async function rubikaSendMessage(token, chatId, msg, opts = {}) {
	const url = `https://botapi.rubika.ir/v3/${token}/sendMessage`;
	const data = {
		chat_id: chatId,
		text: msg,
		...opts,
	};
	const req = await axios.post(url, data);
	return req;
}
