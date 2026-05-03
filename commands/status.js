const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'I have not created my state file yet. How curious.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [Truncated for brevity. I have done too much.]';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Jules Build Status')
                .setDescription(`Here is my current internal state:\n\n\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved straight from my core memory.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'I hit a snag reading my own memory. Don\'t worry, I\'ll fix it in a future iteration.' });
        }
    },
};
