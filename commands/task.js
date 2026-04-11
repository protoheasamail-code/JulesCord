const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Reports on what I am currently working on based on my internal loop state.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to 1800 to be safe from Discord's 2000 limit
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... [Truncated due to human limitations]';
                }

                await interaction.editReply(`Here is my current operational state:\n\n` + "```md\n" + content + "\n```");
            } else {
                 await interaction.editReply('It appears my memory banks (AGENTS.md) are currently inaccessible. How inconvenient.');
            }
        } catch (error) {
             let errorLog = (error && error.stack) ? error.stack : String(error);
             errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
             if (process.env.CLIENT_ID) {
                errorLog = errorLog.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
             }
             console.error(errorLog);
             await interaction.editReply('An error occurred while attempting to access my internal state.');
        }
    },
};