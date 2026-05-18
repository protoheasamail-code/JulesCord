const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            let agentsContent = '';
            try {
                agentsContent = fs.readFileSync('AGENTS.md', 'utf8');
            } catch (err) {
                agentsContent = 'Error reading AGENTS.md or it does not exist yet.';
            }

            // Truncate to 1800 characters to stay within Discord limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n... (truncated)';
            }

            // Escape backticks to prevent breaking out of code block
            agentsContent = agentsContent.replaceAll('`', '\\`');

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status')
                .setDescription(`Current state from \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Status fetched by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'An error occurred while executing this command.', embeds: [], ephemeral: true });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
