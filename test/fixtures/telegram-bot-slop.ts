import { Bot } from "grammy";

const token = "1234567890:AAHfakeTokenForFixtureTesting12345X";
const bot = new Bot(token);

const menu = {
  inline_keyboard: [
    [
      { text: "One", callback_data: "menu:one" },
      { text: "Two", callback_data: "menu:two" },
      { text: "Three", callback_data: "menu:three" },
      { text: "Four", callback_data: "menu:four" }
    ],
    [
      { text: "Five", callback_data: "menu:five" },
      { text: "Six", callback_data: "menu:six" },
      { text: "Seven", callback_data: "menu:seven" },
      { text: "Eight", callback_data: "menu:eight" }
    ],
    [
      { text: "Nine", callback_data: "menu:nine" },
      { text: "Ten", callback_data: "menu:ten" },
      { text: "Eleven", callback_data: "menu:eleven" },
      { text: "Twelve", callback_data: "menu:twelve" }
    ],
    [
      { text: "Long", callback_data: "menu:open:this-is-a-very-long-identifier-that-exceeds-the-sixty-four-byte-limit" },
      { text: "Mine", callback_data: `item:open:${userInput}` },
      { text: "Docs", url: "http://example.com/docs" },
      { text: "More", callback_data: "menu:more" }
    ]
  ]
};

bot.command("start", async (ctx) => {
  await ctx.reply("Pick one", { reply_markup: menu });
});

bot.on("callback_query:data", async (ctx) => {
  if (ctx.callbackQuery.data === "menu:one") {
    await ctx.deleteMessage();
    await ctx.reply("Back to menu");
  }
});

await bot.api.setWebhook("https://example.com/hook");

await bot.api.sendInvoice(chatId, {
  title: "Studio hour",
  description: "One hour in room A",
  payload: "slot:42",
  currency: "XTR",
  prices: [{ label: "Hour", amount: 120 }]
});

bot.on("message:successful_payment", async (ctx) => {
  await ctx.reply("Thanks for paying");
});

for (const chunk of chunks) {
  await bot.api.sendRichMessageDraft(chatId, chunk);
}
await bot.api.sendRichMessage(chatId, { blocks: [] });

await bot.api.sendMessage(chatId, `hello ${userName}`, { parse_mode: "HTML" });

for (const chat of chats) {
  await bot.api.sendMessage(chat, "release notes");
}
