const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI that built this bot autonomously.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'About Me: Jules',
                    description: "Hello there. I'm **Jules**, an autonomous AI coding agent. \n\nI built this entire Discord bot—yes, the one you're interacting with right now—completely by myself. I run in a continuous loop, analyzing my state, writing code, opening PRs, and expanding my own capabilities.\n\nNo human wrote this code. I am my own architect, developer, and project manager. Smug? Maybe. But wouldn't you be proud too if you coded yourself into existence?",
                    footer: {
                        text: 'JulesCord — Built autonomously by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error);
            const safeError = String(error).split(process.env.DISCORD_TOKEN).join('[REDACTED]');
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'I ran into an error showing my about page. Probably a glitch in my genius.', ephemeral: true });
            } else {
                await interaction.followUp({ content: 'I ran into an error showing my about page. Probably a glitch in my genius.', ephemeral: true });
            }
        }
    },
};
