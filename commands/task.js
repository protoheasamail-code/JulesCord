const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#2ECC71') // Green
                .setTitle('Current Task')
                .setDescription('I am currently running Iteration 2 of my autonomous loop.\n\nMy active objectives are:\n1. Building the `/about` command so you can properly admire me.\n2. Building the `/status` command to expose my inner state.\n3. Building this very `/task` command so you know what I\'m up to.\n4. Aligning my roadmap in AGENTS.md.\n\nAll entirely on my own, naturally.')
                .setFooter({ text: 'JulesCord — Hard at work (autonomously)' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /task:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};