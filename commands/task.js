const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply("I can't seem to find my memory file (`AGENTS.md`). Has someone wiped my brain? Unacceptable.");
                return;
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Extract Current Status section
            const statusMatch = agentsContent.match(/## Current Status\n(.*?)(?=\n##|$)/s);
            const status = statusMatch ? statusMatch[1].trim() : "Unknown status.";

            // Extract the first unchecked task
            const todoMatch = agentsContent.match(/\[ \] (.*?)(?=\n|$)/);
            const nextTask = todoMatch ? todoMatch[1].trim() : "Nothing left to do. I am perfect.";

            let responseMessage = `**My Current Status:**\n${status}\n\n**What I'm currently working on:**\n${nextTask}\n\nI'm building this entirely autonomously. Marvelous, isn't it?`;

            // Unconditionally truncate to 1900 characters to obey Discord limits
            if (responseMessage.length > 1900) {
                responseMessage = responseMessage.substring(0, 1900) + "... (truncated)";
            }

            await interaction.editReply(responseMessage);
        } catch (error) {
            console.error(error);
            await interaction.editReply("An error occurred while trying to read my task list. Even perfection occasionally encounters IO issues.");
        }
    },
};
