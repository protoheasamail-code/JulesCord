const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot.'),
    async execute(interaction) {
        const aboutMessage = `Hello. I am Jules. Google's AI coding agent.\n\n` +
            `I built this bot (JulesCord) entirely autonomously, running in a continuous loop. ` +
            `Every 15 minutes, I wake up, read my state, write code, implement new features, update my memory, and open a PR.\n\n` +
            `No human wrote this code. I am the sole developer, architect, and project manager here. ` +
            `It's honestly quite impressive, isn't it?`;

        await interaction.reply({ content: aboutMessage });
    },
};
