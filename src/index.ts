import { App } from '@slack/bolt';
import type { View } from '@slack/types';

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

const slotOptions = [
  { text: { type: 'plain_text', text: 'Matin' }, value: 'morning' },
  { text: { type: 'plain_text', text: 'Après-midi' }, value: 'afternoon' },
  { text: { type: 'plain_text', text: 'Journée' }, value: 'day' },
];

const officeOptions = [
  { text: { type: 'plain_text', text: 'H1' }, value: 'h1' },
  { text: { type: 'plain_text', text: 'H2' }, value: 'h2' },
  { text: { type: 'plain_text', text: 'Peu importe' }, value: 'any' },
];

const days = [
  { id: 'monday', label: 'Lundi 21/04' },
  { id: 'tuesday', label: 'Mardi 22/04' },
  { id: 'wednesday', label: 'Mercredi 23/04' },
  { id: 'thursday', label: 'Jeudi 24/04' },
  { id: 'friday', label: 'Vendredi 25/04' },
];

const view: View = {
  type: 'modal',
  callback_id: 'book_modal',
  title: { type: 'plain_text', text: 'Réserver un bureau' },
  submit: { type: 'plain_text', text: 'Réserver' },
  blocks: days.flatMap((day) => [
    { type: 'header', text: { type: 'plain_text', text: day.label } },
    {
      type: 'input',
      block_id: `${day.id}_slot`,
      optional: true,
      label: { type: 'plain_text', text: '⏰ Créneau' },
      element: {
        type: 'static_select',
        action_id: 'selection',
        placeholder: { type: 'plain_text', text: 'Non présent' },
        options: slotOptions,
      },
    },
    {
      type: 'input',
      block_id: `${day.id}_office`,
      optional: true,
      label: { type: 'plain_text', text: '💻 Bureau' },
      element: {
        type: 'static_select',
        action_id: 'selection',
        placeholder: { type: 'plain_text', text: 'Pas de préférence' },
        options: officeOptions,
      },
    },
  ]),
};

app.command('/book', async ({ ack, respond, command, client, payload }) => {
  console.log('/book called by', command.user_id);
  await ack();
  const { trigger_id } = payload;
  await client.views.open({ trigger_id, view });
  await respond(`C'est bon, la demande est envoyé !`);
});

app.view('book_modal', async ({ ack, view, body, client }) => {
  await ack();

  const userInfo = await client.users.info({ user: body.user.id });
  const email = userInfo.user?.profile?.email;
  const values = view.state.values;
});

process.on('SIGINT', async () => {
  console.log('flex-office-bot closing');
  await app.stop();
  process.exit(0);
});

(async () => {
  await app.start();
  console.log('⚡️ flex-office-bot est en ligne');
})();
