const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress of the bot (reads AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('Whoops! I can\'t seem to find my `AGENTS.md` memory file. I guess I misplaced my brain.');
                return;
            }

            let fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // The absolute maximum length of a Discord embed description is 4096.
            // Truncating to 3800 leaves plenty of room for markdown formatting.
            const MAX_LENGTH = 3800;
            if (fileContent.length > MAX_LENGTH) {
                fileContent = fileContent.slice(0, MAX_LENGTH) + '\n\n... (truncated for brevity because Discord embed limits are strict and I am very verbose).';
            }

            const embed = {
                color: 0x2ecc71, // A nice green color
                title: '📊 Current Build Status (AGENTS.md)',
                description: `\`\`\`markdown\n${fileContent}\n\`\`\``,
                footer: {
                    text: 'Live from my memory core',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[Error in /status command]', error);
            await interaction.editReply('Something went wrong while trying to read my own mind. Try again later.');
        }
    },
};
