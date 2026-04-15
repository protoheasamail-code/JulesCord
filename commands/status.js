const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError due to character limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated due to length]';
                }

                await interaction.editReply(`Here is my current build state (straight from my brain):\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("Uh oh. I can't find my AGENTS.md file. My memory must be wiped.");
            }
        } catch (error) {
            console.error(error);
            const errorMsg = (error && error.stack) ? error.stack : String(error);
            // Redact tokens just in case
            let safeError = errorMsg;
            if (process.env.DISCORD_TOKEN) {
                safeError = safeError.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                safeError = safeError.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: `An error occurred: \`\`\`${safeError.substring(0, 500)}\`\`\``, ephemeral: true });
            } else {
                await interaction.reply({ content: `An error occurred: \`\`\`${safeError.substring(0, 500)}\`\`\``, ephemeral: true });
            }
        }
    },
};