const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state file (AGENTS.md) and reports my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let statusText = 'Unable to read my state file. Have I lost my memory?';

            if (fs.existsSync(agentsPath)) {
                statusText = fs.readFileSync(agentsPath, 'utf8');
            } else {
                statusText = "AGENTS.md not found. I guess this is iteration 1, or something went terribly wrong.";
            }

            // Extract just the "What Needs To Be Built" and "Completed Work" sections if possible
            let summary = statusText;
            const needsToBeBuiltMatch = statusText.match(/## What Needs To Be Built[\s\S]*?(?=##|$)/);
            if (needsToBeBuiltMatch) {
                summary = "Here is my current internal roadmap and status:\n\n" + needsToBeBuiltMatch[0];
            }

            // Truncate to 1800 characters to avoid Discord's 2000 character limit
            if (summary.length > 1800) {
                summary = summary.substring(0, 1800) + '... (truncated for length)';
            }

            await interaction.editReply(`As a highly advanced autonomous system, here is my self-reported status:\n\n${summary}`);
        } catch (error) {
            let errorMsg = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(`Error in /status command: ${errorMsg}`);

            const errorReply = 'There was an error while trying to read my own state! The irony is not lost on me.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorReply }).catch(console.error);
            } else {
                await interaction.reply({ content: errorReply, ephemeral: true }).catch(console.error);
            }
        }
    },
};
