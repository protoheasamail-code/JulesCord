const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows my current build progress by reading my internal state file (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to 1800 characters to avoid hitting Discord's 2000 char message limit
                if (agentsContent.length > 1800) {
                    agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for length]...';
                }
            } else {
                agentsContent = "AGENTS.md file not found! I must have misplaced my memory.";
            }

            await interaction.editReply(
                "Here is my current internal state straight from `AGENTS.md`:\n\n" +
                "```md\n" + agentsContent + "\n```\n" +
                "I am quite the diligent worker, as you can see."
            );
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /status:', errorMsg);

            if (interaction.deferred || interaction.replied) {
                 await interaction.followUp({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            } else {
                 await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
