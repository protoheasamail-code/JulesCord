const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs/promises');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = await fs.readFile(agentsPath, 'utf8');

            // Discord messages have a 2000 character limit. Truncating to 1800 to be safe with surrounding text.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (truncated due to length limits)';
            }

            await interaction.editReply({
                content: `Here is my current internal state (from \`AGENTS.md\`):\n\n\`\`\`md\n${content}\n\`\`\``
            });

        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command:\n${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command or reading my state file!' }).catch(() => {});
            } else {
                await interaction.reply({ content: 'There was an error while executing this command or reading my state file!', ephemeral: true }).catch(() => {});
            }
        }
    },
};
