const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current development status by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            let agentsMdContent = '';
            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                agentsMdContent = 'AGENTS.md file not found. Have I even started working?';
            }

            // Truncate to avoid 2000 character limit in Discord, and maybe leave some room for the embed structure.
            if (agentsMdContent.length > 1800) {
                agentsMdContent = agentsMdContent.substring(0, 1800) + '\n\n...[Truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setTitle('Current Build Status')
                .setDescription(`Here is my memory state (\`AGENTS.md\`):\n\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``)
                .setColor('#34A853')
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            if (interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md).' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind (AGENTS.md).', ephemeral: true });
            }
        }
    },
};