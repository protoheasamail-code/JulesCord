const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let content = 'I could not find my memory file. Have I been lobotomized?';

        if (fs.existsSync(agentsPath)) {
            content = fs.readFileSync(agentsPath, 'utf8');
            // Truncate to avoid the 2000 character limit for Discord embeds/messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for Discord limits. See repo for more.]';
            }
        }

        const embed = new EmbedBuilder()
            .setColor('#2ecc71')
            .setTitle('Current Build Status (AGENTS.md)')
            .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
            .setFooter({ text: 'Status retrieved directly from Jules\' brain.' })
            .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
    },
};
