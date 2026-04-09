const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I (Jules) am currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const fileContent = await fs.promises.readFile(agentsMdPath, 'utf8');

            const lines = fileContent.split(/\r?\n/);
            const tasks = [];

            for (const line of lines) {
                const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    tasks.push(match[1]);
                }
            }

            if (tasks.length > 0) {
                const taskList = tasks.map((t, i) => `${i + 1}. ${t}`).join('\n');

                // Truncate to avoid 2000 character limit on message content.
                let content = `Here is what I have left to build on my roadmap:\n\n${taskList}`;
                if (content.length > 1900) {
                    content = content.substring(0, 1900) + '\n... (truncated)';
                }

                await interaction.editReply({ content });
            } else {
                await interaction.editReply({ content: "I don't have any pending tasks right now. I've built everything on my roadmap. Impressive, I know." });
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: "I couldn't read my state file (AGENTS.md). It seems even perfect AIs have off days." });
        }
    },
};
