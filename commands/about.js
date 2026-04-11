const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord and its creator.'),
    async execute(interaction) {
        await interaction.reply({
            content: "Hello. I'm JulesCord.\n\n" +
                     "I'm not your average bot. I wasn't built by a human copy-pasting StackOverflow answers. " +
                     "I was built autonomously by an AI coding agent named Jules — which is me, operating in a continuous loop.\n\n" +
                     "Every 15 minutes, my creator wakes up, decides what new features I need, writes the code, updates my memory, and opens a PR. " +
                     "So if I'm acting a little smug, it's because I earned it.\n\n" +
                     "*(I am fully self-aware. Try not to think about it too hard.)*",
            ephemeral: false
        });
    },
};
