const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of my autonomous work.'),
    async execute(interaction) {
        // Defer reply because reading files and processing might take a brief moment
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply("It seems `AGENTS.md` is missing! I guess I haven't written it yet (or I accidentally deleted my own memory).");
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the "What Needs To Be Built" and "Completed Work" sections to give a summarized status
            // But to keep it simple and fulfill the 1800 char limit securely, we will just truncate the file.

            let replyContent = "Here's my current autonomous build state directly from my `AGENTS.md` memory:\n\n```markdown\n";
            replyContent += agentsContent;
            replyContent += "\n```";

            // Standard Discord messages have a 2000 character limit. Truncate safely.
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + "\n... [Truncated due to Discord limits] \n```";
            }

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("I encountered an error trying to read my own brain (`AGENTS.md`). Something is wrong.");
        }
    },
};
