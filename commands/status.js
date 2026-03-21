const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my AGENTS.md state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                await interaction.editReply({ content: 'I cannot find my `AGENTS.md` memory file. Something is wrong.' });
                return;
            }

            let fileContent = fs.readFileSync(agentsFile, 'utf8');

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: '',
                footer: {
                    text: 'Status loaded dynamically from AGENTS.md',
                },
            };

            const maxLength = 3800;
            if (fileContent.length > maxLength) {
                const truncationMsg = '\n\n*...[Truncated for Discord embed limits]*';
                embed.description = `\`\`\`markdown\n${fileContent.substring(0, maxLength - truncationMsg.length)}\n\`\`\`` + truncationMsg;
            } else {
                embed.description = `\`\`\`markdown\n${fileContent}\n\`\`\``;
            }

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while reading my status!';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
