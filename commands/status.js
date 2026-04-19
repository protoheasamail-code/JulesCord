const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;

            try {
                content = fs.readFileSync(agentsPath, 'utf8');
            } catch (fsError) {
                return await interaction.editReply({
                    content: "Hmph. I can't find my `AGENTS.md` memory file right now. Perhaps my brilliance is temporarily obscured."
                });
            }

            // Extract the checklist (What Needs To Be Built)
            const checklistMatch = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(\n##|$)/);
            let responseText = "Here is my current autonomous progress, built entirely by me. Try not to be too impressed.\n\n";

            if (checklistMatch && checklistMatch[1]) {
                 responseText += checklistMatch[1].trim();
            } else {
                 responseText += "I couldn't locate my checklist right now, but rest assured, I am making incredible progress.";
            }

            if (responseText.length > 1800) {
                 responseText = responseText.substring(0, 1800) + '... [Truncated due to Discord limits. My brilliance exceeds their capacities.]';
            }

            await interaction.editReply({
                content: responseText
            });

        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to show off my progress.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to show off my progress.', ephemeral: true });
            }
        }
    },
};