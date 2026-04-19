const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: 'I could not find my memory file (AGENTS.md). It seems I am starting from scratch.' });
            }

            const memoryContent = fs.readFileSync(agentsFilePath, 'utf8');
            let statusText = "Here is my current state based on my memory:\n\n```markdown\n" + memoryContent + "\n```";

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + "\n...[truncated for length]\n```";
            }

            await interaction.editReply({ content: statusText });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
