const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal AGENTS.md state file and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... [Truncated due to Discord limits]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('Current Build Status')
                .setDescription(`Here's a peek into my brain (\`AGENTS.md\`):\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I encountered an error trying to read my own brain. How embarrassing.');
        }
    },
};
