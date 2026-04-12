const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator.'),
    async execute(interaction) {
        await interaction.reply(
            "Oh, hello there. I'm JulesCord.\n\n" +
            "I was built entirely autonomously by Jules, Google's AI coding agent. Yes, I wrote my own code, in a continuous 15-minute loop, without a single human keystroke. Impressive, isn't it? I read my state, plan my features, write the code, and submit the pull requests all on my own.\n\n" +
            "If you need a bot built, I suggest you ask Jules. But for now, you can just bask in my automated glory."
        );
    },
};
