const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress based on my memory file (AGENTS.md).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("I cannot find my memory file (AGENTS.md). Perhaps I haven't built it yet, or someone moved it.");
                return;
            }

            const agentsData = fs.readFileSync(agentsPath, 'utf8');
            let replyText = `Here is my current build progress:\n\n${agentsData}`;

            // Truncate to 1800 characters to prevent DiscordAPIError
            if (replyText.length > 1800) {
                replyText = replyText.substring(0, 1800) + '... (truncated due to Discord limits)';
            }

            await interaction.editReply(replyText);
        } catch (error) {
            console.error(error);
            const errorMsg = (error && error.stack) ? error.stack : String(error);
            // Ensure safe output, though no env vars should be dumped here
            await interaction.editReply(`An error occurred while trying to read my status:\n${errorMsg.substring(0, 500)}`);
        }
    },
};
