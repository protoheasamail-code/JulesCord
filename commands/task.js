const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on by reading my memory (AGENTS.md).'),
    async execute(interaction) {
        // Defer the reply to prevent timeout while reading file
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            // Discord has a 2000 character limit for messages. Truncate to 1900 to be safe
            if (agentsContent.length > 1900) {
                agentsContent = agentsContent.substring(0, 1900) + '\n\n... (Truncated due to Discord limits. I have a lot of thoughts.)';
            }

            await interaction.editReply({
                content: `Here is what I'm currently tracking in my internal state:\n\n\`\`\`md\n${agentsContent}\n\`\`\``,
            });
        } catch (error) {
            console.error(error);
            const errorLog = (error && error.stack) ? error.stack : String(error);
            // Replace any potential secrets in the error log (though there shouldn't be any here)
            const safeLog = errorLog.replaceAll(process.env.DISCORD_TOKEN || 'MISSING_TOKEN', '[REDACTED_TOKEN]');

            await interaction.editReply({
                content: `I encountered an error trying to read my own mind:\n\`\`\`\n${safeLog.substring(0, 1500)}\n\`\`\``
            });
        }
    },
};
