const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            let agentsMdContent = '';
            try {
                agentsMdContent = fs.readFileSync('AGENTS.md', 'utf8');
            } catch (err) {
                agentsMdContent = 'Could not read AGENTS.md at this time.';
            }

            // Extract the "What Needs To Be Built" section if possible
            let checklist = agentsMdContent;
            const startIndex = agentsMdContent.indexOf('## What Needs To Be Built');
            if (startIndex !== -1) {
                const nextSectionIndex = agentsMdContent.indexOf('##', startIndex + 10);
                if (nextSectionIndex !== -1) {
                    checklist = agentsMdContent.substring(startIndex, nextSectionIndex).trim();
                } else {
                    checklist = agentsMdContent.substring(startIndex).trim();
                }
            }

            // Truncate to prevent DiscordAPIError (max 4096 for embed descriptions)
            // Keeping it under 1800 to be extremely safe, as requested.
            if (checklist.length > 1800) {
                checklist = checklist.substring(0, 1800) + '\n... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setTitle('Jules Build Status')
                .setDescription(`Here is my current internal roadmap state:\n\n\`\`\`markdown\n${checklist}\n\`\`\``)
                .setColor(0x00FF00)
                .setFooter({ text: 'Reading live state from AGENTS.md' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error executing /status:', errorString);
            await interaction.editReply({ content: 'An error occurred while executing this command.' });
        }
    },
};
