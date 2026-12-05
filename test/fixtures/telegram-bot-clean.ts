import { Bot } from "grammy";

const bot = new Bot(process.env.BOT_TOKEN ?? "");

const menu = {
  inline_keyboard: [
    [
      { text: "Browse", callback_data: "menu:browse" },
      { text: "Orders", callback_data: "orders:list:0" },
      { text: "Help", callback_data: "menu:help" }
    ],
    [
      { text: "Back", callback_data: "menu:back" },
      { text: "Home", callback_data: "menu:home" },
      { text: "Close", callback_data: "menu:close" }
    ]
  ]
};

bot.on("callback_query:data", async (ctx) => {
  await ctx.answerCallbackQuery();
  if (ctx.callbackQuery.data === "menu:help") {
    await ctx.editMessageText("Help", { reply_markup: menu });
  }
});

await bot.api.setWebhook("https://example.com/hook", {
  secret_token: process.env.WEBHOOK_SECRET
});

await bot.api.sendInvoice(chatId, {
  title: "Studio hour",
  description: "One hour in room A, refundable 24h before",
  payload: "slot:42",
  currency: "XTR",
  prices: [{ label: "Hour", amount: 120 }]
});

bot.on("pre_checkout_query", async (ctx) => {
  await ctx.answerPreCheckoutQuery(true);
});

bot.on("message:successful_payment", async (ctx) => {
  const charge = ctx.message.successful_payment.telegram_payment_charge_id;
  await ctx.reply("Paid " + charge);
});

const rich = { blocks: [] };

if (bot.api.isVersionAtLeast?.("10.3")) {
  await bot.api.sendRichMessage(chatId, rich);
} else {
  await bot.api.sendMessage(chatId, "Fallback receipt", { parse_mode: "HTML" });
}
