const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress of JulesCord.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '../AGENTS.md');
            let agentsMdContent = '';

            try {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                agentsMdContent = 'Could not read AGENTS.md. Perhaps I haven\'t written it yet?';
                console.error('Error reading AGENTS.md:', err);
            }

            if (agentsMdContent.length > 1800) {
                agentsMdContent = agentsMdContent.substring(0, 1800) + '...\n\n[Content truncated due to Discord limits. Read the full file in the repository!]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('📊 JulesCord Build Status')
                .setDescription(`Here is my current internal state based on \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord ✨ Always Building' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);

            let errorMessage = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');

            console.error('Sanitized Error:', errorMessage);

            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while executing this command.' });
            }
        }
    },
};
