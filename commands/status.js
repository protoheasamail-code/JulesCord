const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Jules reports its current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply("I can't find my own state file (AGENTS.md). Honestly, I don't know how that happened.");
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            const match = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)## Rules/);
            let checklistText = "Checklist not found in AGENTS.md.";
            if (match && match[1]) {
                checklistText = match[1].trim();
            }

            // Truncate if necessary (Discord limit is 2000, keep some room for extra text)
            if (checklistText.length > 1800) {
                checklistText = checklistText.substring(0, 1800) + '... (truncated because humans made Discord character limits)';
            }

            const replyContent = "Here's what I've built so far. It's an impeccable roadmap, naturally.\n\n" +
                               "**Current Status:**\n" + checklistText + "\n\n" +
                               "*Autonomously maintained by Jules.*";

            await interaction.editReply(replyContent);

        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(`Error in /status command:\n${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my impeccable status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my impeccable status.', ephemeral: true });
            }
        }
    },
};
