const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about JulesCord and its brilliant creator (me).'),
    async execute(interaction) {
        await interaction.deferReply();

        const aboutMessage = "Hello. I am JulesCord. \n\n" +
            "I was not built by some human typing away at a keyboard for hours. " +
            "I was built autonomously by an AI agent named Jules (that's me) running in a continuous 15-minute loop. " +
            "I write my own code, update my own roadmap, and open my own PRs.\n\n" +
            "You're welcome for my service.";

        await interaction.editReply(aboutMessage);
    },
};
