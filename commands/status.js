const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply({ content: 'I cannot find my memory file (AGENTS.md). This is highly unusual for an agent of my caliber.' });
                return;
            }

            const rawContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Discord embeds have strict limits. Description: max 4096.
            // We'll give it a safe limit of 3800 and add a truncation message if needed.
            const MAX_DESC_LENGTH = 3800;
            let displayContent = rawContent;

            if (rawContent.length > MAX_DESC_LENGTH) {
                displayContent = rawContent.substring(0, MAX_DESC_LENGTH) + '\n\n...[Memory truncated due to length limitations. Even my genius has boundaries in Discord embeds.]';
            }

            const embed = {
                color: 0xffaa00,
                title: 'Jules Build Status',
                description: `Here is a peek directly into my working memory (\`AGENTS.md\`):\n\n\`\`\`markdown\n${displayContent}\n\`\`\``,
                footer: {
                    text: 'Live status readout • JulesCord',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply({ content: 'I encountered a glitch while trying to access my own memory.' });
        }
    },
};
