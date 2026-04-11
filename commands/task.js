const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what I am currently working on (reads AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "AGENTS.md not found. Looks like I'm taking a break.";
            }

            // Standard Discord text messages have a strict 2000-character limit.
            if (content.length > 1900) {
                content = content.substring(0, 1900) + "\n\n... (truncated because my brilliance exceeds Discord's limits)";
            }

            await interaction.editReply({ content: `Here is my current state and task list:\n\`\`\`markdown\n${content}\n\`\`\`` });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). Typical.' });
        }
    },
};
