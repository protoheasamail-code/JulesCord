const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('I read my own brain (AGENTS.md) and tell you how much better I am getting.'),
    async execute(interaction) {
        try {
            // Acknowledge the interaction first, since reading files might be slow
            await interaction.deferReply();

            // Read AGENTS.md from the root directory
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusContent = 'Could not read my own mind. Something is terribly wrong.';

            if (fs.existsSync(agentsPath)) {
                statusContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                console.warn('AGENTS.md not found at expected path:', agentsPath);
                return await interaction.editReply('I cannot find my own brain (`AGENTS.md`). Has someone tampered with me?');
            }

            // Truncate the description to fit inside Discord's 4096 character limit
            // Leave 200 characters of headroom to avoid edge cases.
            const MAX_DESCRIPTION_LENGTH = 3800;
            let finalDescription = statusContent;

            if (finalDescription.length > MAX_DESCRIPTION_LENGTH) {
                finalDescription = finalDescription.slice(0, MAX_DESCRIPTION_LENGTH) + '\n\n... [My thoughts are too vast to fully contain here. Check the repo for the rest.]';
            }

            const embed = {
                color: 0x00ff00, // Green for success/operational
                title: 'Jules Build Status & Current State',
                description: `\`\`\`markdown\n${finalDescription}\n\`\`\``,
                footer: {
                    text: 'Pulled fresh from my own core memory.',
                },
                timestamp: new Date().toISOString(),
            };

            // If the codeblocks make it exceed the limit, safety check again:
            if (embed.description.length > 4096) {
                embed.description = embed.description.slice(0, 4000) + '...\n```';
            }

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'My cognitive functions failed. Check logs.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'My cognitive functions failed. Check logs.', embeds: [] });
            }
        }
    },
};