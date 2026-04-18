import { App } from '@slack/bolt';

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

app.command('/book', async ({ ack, respond, command }) => {
  await ack();
  await respond(`Salut <@${command.user_id}> 👋 Le bot est vivant !`);
});

(async () => {
  await app.start();
  console.log('⚡️ flex-office-bot est en ligne');
})();
