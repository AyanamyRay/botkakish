const { Bot, InlineKeyboard } = require("grammy");

// Create a bot object
const bot = new Bot("8557343290:AAEgCqb9YO9Cw68eJYTPK71uVyX_5VP6NNI"); // <-- place your bot token in this string

// клавиатуры ==========================================
const menuKeyboard = new InlineKeyboard()
.text('начать игру','start_game')
.text('Статистика','statistc')
.row()
.text('Выйти в главное меню', 'main_menu')
;

const playKeyboard = new InlineKeyboard()
.text('орел', 'orel')
.text('решка', 'reshka')

const playAgain = new InlineKeyboard()
.text('сыграть еще раз', 'play_again')
.text ('выйти в меню игры', 'back_menu')

const r34 = new InlineKeyboard()
.text('вали отсюда черт', 'back_r34')


// ===================================================
bot.command('help', (ctx) => {
    console.log(ctx);
    ctx.reply ('Вот список доступных команд бебебе: \n/start: Выводит приветствие \n/images: Выводит рандом фото \n/start_game: Появляется меню игры "Депни себя и получи нихера"')
    ctx.react ('🤡');
})


bot.command('start', (ctx) => {
    console.log(ctx);
    ctx.reply ('Приветик Анон, хотя я знаю, что тебя зовут ' + ctx.from.first_name);
    ctx.react ('🤡');
})

bot.command('start_game', (ctx) => {
    saveUser(ctx.from.id)
    console.log(ctx);
    ctx.reply ("Депни свою душу \nВыбери сторону", {
        reply_markup: menuKeyboard
    });
    ctx.react ('🤡');
})

bot.command('main_menu', (ctx) => {
    console.log(ctx);
    ctx.reply ("Веселись вот то что я тебе позволяю сделать \n/start: так уж и быть я поприветствую тебя снова \n/help: Ты реально пользуешься этой кнопкой помощи?(специально для тебя я ее даже доделывать не буду) \n/images: нажми на эту команду (или введи ее) и я скину тебе самые сокровенные фото \n/menu_game: я выведу тебе меню игры что бы ты депнул всё что у тебя есть \n/r34: ооооо это самая секретная команда");
    ctx.react ('🤡');
})

bot.command('r34', (ctx) => {
    console.log(ctx);
    ctx.reply ("выйди отсюда розбийник", {
        reply_markup: r34
    });
    ctx.react ('🤡');
})

// эта команда отправляет рандомно 4 фото и ставит реакцию 
bot.command('images', (ctx) => {
    console.log(ctx);
    let images = [
    'https://avatars.mds.yandex.net/i?id=c8e049e938277e55614cecf39ce0e694_l-4266591-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=0d160bc8fdfd56fdaa94d0e73270ff09_l-4384503-images-thumbs&n=13',
    'https://i.pinimg.com/736x/40/bd/ac/40bdac7b50f4e8af741400a6abfae979.jpg',
    'https://i.yapx.ru/craMA.jpg'
    ]; 
    let randNumber = Math.floor(Math.random() * images.length);
    ctx.replyWithPhoto(images[randNumber]);
    ctx.reply ('Be be be be be');
    ctx.react ('🤡');
});
//======================================================================================
// Register listeners to handle messages
// bot.on("message:text", (ctx) => ctx.reply("Echo: be be be " + ctx.message.text));
bot.on('message', (ctx) => {
    console.log(ctx);
    if(ctx.message.text[0]==='/'){
        ctx.reply ("такой комнды нет, используй /help и поплачь be be be")
    }else ctx.reply(ctx.message.text.split('').reverse().join('') + " Be be be");
    ctx.react ('🤡');
})


// обработка клавиатуры
bot.callbackQuery('start_game', (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    ctx.reply('выбери', {reply_markup: playKeyboard})
})

bot.callbackQuery('statistc', (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    let user = userStatistic.get(ctx.from.id)
    ctx.reply(`побед: ${user.wins}, поражений: ${user.loses}`);    
})


bot.callbackQuery('orel', (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    play(ctx)
})

bot.callbackQuery('reshka', (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    play(ctx)
})

bot.callbackQuery('play_again', (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    ctx.reply('выбери', {reply_markup: playKeyboard})
})

bot.callbackQuery('back_menu', (ctx) => {
    ctx.deleteMessage();
    ctx.answerCallbackQuery();
    ctx.reply('выбери продолжать или выйти как плакса клякса', {reply_markup: menuKeyboard})
})


// =====================================

function play(ctx){

    let isWin = Math.random() > 0.5;
    let choose = ctx.match;

    updateUser(ctx.from.id, isWin)

    if(isWin){
        if(choose == 'reshka'){
            ctx.reply('выпала решка тебе повезло 🤡❤️', {reply_markup: playAgain})
        } else 
            ctx.reply('выпал орел тебе повезло 🤡❤️', {reply_markup: playAgain})
    }else {
        if(choose == 'reshka'){
            ctx.reply('выпал орел ты проиграл 🤡😂😂😂💩💩', {reply_markup: playAgain})
        } else ctx.reply('вот тебе решка ты проиграл 🤡😂😂😂💩💩', {reply_markup: playAgain} )
    }
    
}

function saveUser(user_id) {
    if (userStatistic.get(user_id)) return;

    userStatistic.set(user_id, {wins: 0, loses: 0})
    console.log('пользователь сохранен:', userStatistic);
}

function updateUser(user_id, isWin){
    if (!userStatistic.get(user_id)) saveUser(user_id);

    let user = userStatistic.get(user_id);
    if(isWin){
        user.wins += 1;
    } else {
        user.loses += 1;
    }
    console.log ('пользователь обновлен:', user);

}





//============================================================


const userStatistic = new Map();


































// Start the bot (using long polling)
bot.start();