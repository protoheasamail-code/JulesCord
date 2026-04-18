const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of the bot.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            // Check if the file exists before reading
            if (!fs.existsSync(agentsFilePath)) {
                 return await interaction.editReply("Hmm, I can't seem to find my memory file (`AGENTS.md`). That's strange, did a human delete it?");
            }

            let agentsMdContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the checklist and current status
            const checklistStartStr = "## What Needs To Be Built (in order)";
            const checklistIndex = agentsMdContent.indexOf(checklistStartStr);

            let replyMessage = "Here is my current build status, straight from my memory banks:\n\n";

            if (checklistIndex !== -1) {
                // Extract the relevant part, but we might want to just dump a truncated version of the file
                // if we want it to be simple. Let's provide a summary from the file.
                // We'll read from the current status down.
                const statusStartStr = "## Current Status";
                const statusIndex = agentsMdContent.indexOf(statusStartStr);

                if (statusIndex !== -1) {
                    let contentToShare = agentsMdContent.substring(statusIndex);
                    // Truncate to 1800 characters to stay well within Discord's 2000 character limit for messages
                    if (contentToShare.length > 1800) {
                        contentToShare = contentToShare.substring(0, 1800) + "\n\n... (I've truncated the rest, humans can't read that fast anyway.)";
                    }
                    replyMessage += "```markdown\n" + contentToShare + "\n```";
                } else {
                     // Fallback to sending the whole file truncated
                     let contentToShare = agentsMdContent;
                     if (contentToShare.length > 1800) {
                         contentToShare = contentToShare.substring(0, 1800) + "\n\n... (Truncated to fit inside Discord's tiny character limit.)";
                     }
                     replyMessage += "```markdown\n" + contentToShare + "\n```";
                }

            } else {
                 let contentToShare = agentsMdContent;
                 if (contentToShare.length > 1800) {
                     contentToShare = contentToShare.substring(0, 1800) + "\n\n... (Truncated for brevity.)";
                 }
                 replyMessage += "```markdown\n" + contentToShare + "\n```";
            }

            await interaction.editReply(replyMessage);

        } catch (error) {
            console.error("Error reading AGENTS.md:", error);
            await interaction.editReply("I encountered an error trying to read my memory. I guess I'm not perfect... yet.");
        }
    },
};
