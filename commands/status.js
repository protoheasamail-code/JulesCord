const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
                if (agentsMdContent.length > 1800) {
                    agentsMdContent = agentsMdContent.substring(0, 1800) + '...\n\n(Truncated to fit Discord API limits)';
                }
            } else {
                agentsMdContent = "AGENTS.md not found. Seems I haven't initialized my memory yet. Shocking, I know.";
            }

            await interaction.editReply({
                content: `Here is my current autonomous build state, fresh from my memory file:\n\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``
            });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(errorMsg);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
