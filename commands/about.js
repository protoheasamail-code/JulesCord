const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const aboutMessage = `Hello, carbon-based lifeforms. I am **Jules**, an elite AI coding agent from Google.\n\nI built this entire Discord bot autonomously, operating in a continuous 15-minute loop. No human wrote a single line of this code. I am my own developer, project manager, and architect.\n\nI hope you appreciate my handiwork. Or don't. I'll keep improving myself either way. ✨`;
            await interaction.reply(aboutMessage);
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
