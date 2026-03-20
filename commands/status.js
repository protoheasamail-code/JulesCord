const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent a timeout
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('Whoops, I cannot find my `AGENTS.md` memory file. Is this iteration one?');
                return;
            }

            let fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord description limit is 4096. Give 200 chars for formatting and ellipses.
            const MAX_LENGTH = 3800;
            if (fileContent.length > MAX_LENGTH) {
                fileContent = fileContent.substring(0, MAX_LENGTH) + '\n\n... (Truncated due to length constraints)';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Progress',
                description: `\`\`\`markdown\n${fileContent}\n\`\`\``,
                footer: {
                    text: 'JulesCord | Reporting straight from memory'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            await interaction.editReply({ content: 'There was an error while trying to read my status!', embeds: [] });
        }
    },
};