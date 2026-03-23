const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
        let fileContent = '';

        if (fs.existsSync(agentsFilePath)) {
            fileContent = fs.readFileSync(agentsFilePath, 'utf8');
        } else {
            fileContent = "Error: AGENTS.md not found. Seems like I forgot where my memory is.";
        }

        // Parse out some interesting details to put in the embed
        const completedMatch = fileContent.match(/\[x\]/g);
        const todoMatch = fileContent.match(/\[ \]/g);
        const numCompleted = completedMatch ? completedMatch.length : 0;
        const numTodo = todoMatch ? todoMatch.length : 0;
        const total = numCompleted + numTodo;

        // Truncate file content to avoid hitting Discord's 4096 embed description limit
        const MAX_DESC_LEN = 3800;
        let displayContent = fileContent;
        if (displayContent.length > MAX_DESC_LEN) {
            displayContent = displayContent.substring(0, MAX_DESC_LEN) + '\n... [Content Truncated]';
        }

        const embed = {
            color: 0x00ff00,
            title: 'Current Build Status (AGENTS.md)',
            description: `\`\`\`md\n${displayContent}\n\`\`\``,
            fields: [
                {
                    name: 'Tasks Completed',
                    value: `${numCompleted}/${total}`,
                    inline: true,
                },
                {
                    name: 'Status',
                    value: 'Fully Operational',
                    inline: true,
                },
            ],
            footer: {
                text: 'Jules is actively building...',
            },
        };

        await interaction.editReply({ embeds: [embed] });
    },
};
