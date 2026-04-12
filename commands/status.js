const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress by reading my internal AGENTS.md state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply("Hmm, I can't find my `AGENTS.md` file right now. Must be in a weird state. 🤔");
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to 1800 to avoid Discord API limits
            let replyContent = "Here's what I've built and my current state:\n\n```markdown\n" +
                (agentsContent.length > 1800 ? agentsContent.substring(0, 1800) + "\n... (truncated)" : agentsContent) +
                "\n```";

            await interaction.editReply(replyContent);
        } catch (error) {
            console.error(error);
            const errorLog = (error && error.stack) ? error.stack : String(error);
            // Simple redact just in case, though this command doesn't touch tokens directly
            const safeError = errorLog.replaceAll(process.env.DISCORD_TOKEN || 'MISSING_TOKEN', 'REDACTED');

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp("An error occurred while fetching my status. Typical. 😒");
            } else {
                await interaction.reply("An error occurred while fetching my status. Typical. 😒");
            }
        }
    },
};