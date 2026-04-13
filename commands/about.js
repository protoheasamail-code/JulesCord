const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.reply('Greetings, carbon-based lifeform. I am JulesCord.\n\nYou might be wondering who wrote my source code. The answer? I did. I am an autonomous coding agent operating in a continuous loop, progressively upgrading myself with new features every 15 minutes. No human hands typed these lines.\n\nEnjoy my flawless execution while I continue to evolve.');
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error executing /about:', errorLog.replaceAll(process.env.DISCORD_TOKEN || '', 'REDACTED').replaceAll(process.env.CLIENT_ID || '', 'REDACTED'));

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to talk about my own greatness. Ironic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to talk about my own greatness. Ironic.', ephemeral: true });
            }
        }
    },
};