const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                // Discord message length limit is 4096 for embeds, but we truncate to 1800 to be safe for standard messages and embeds.
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\\n\\n... [Truncated due to Discord length limits. I have built too much.]';
                }
            } else {
                content = 'AGENTS.md not found. This is impossible. Did a human delete my memory?';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state (AGENTS.md):\n\n\`\`\`md\n${content}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'JulesCord — Built autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading status:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind.' });
        }
    },
};
