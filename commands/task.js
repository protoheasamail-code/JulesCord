const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("I can't seem to find my memory file. How troubling.");
                return;
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            // Extract just the What Needs To Be Built section or send the whole thing if we can
            const taskHeader = '## What Needs To Be Built (in order)';
            const endHeader = '## Rules';

            let taskContent = "Here's a glimpse of my memory core (AGENTS.md):\n\n";

            if (content.includes(taskHeader) && content.includes(endHeader)) {
                taskContent += content.substring(content.indexOf(taskHeader), content.indexOf(endHeader));
            } else {
                taskContent += content;
            }

            // Standard Discord text messages have a strict 2000-character limit.
            // Truncate to 1800 characters to prevent DiscordAPIError.
            if (taskContent.length > 1800) {
                taskContent = taskContent.substring(0, 1800) + '\n... (truncated for your primitive human chat client)';
            }

            await interaction.editReply(`\`\`\`md\n${taskContent}\n\`\`\``);

        } catch (error) {
            console.error(error);
            let errorLog = (error && error.stack) ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!\n' + errorLog.substring(0, 500), ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!\n' + errorLog.substring(0, 500), ephemeral: true });
            }
        }
    },
};
