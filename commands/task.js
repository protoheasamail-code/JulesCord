const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Jules describes what it's currently working on."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

                if (agentsMdContent.length > 1800) {
                    agentsMdContent = agentsMdContent.substring(0, 1800) + '...\n\n[Content truncated for length. But rest assured, I am very busy building myself.]';
                }
            } else {
                agentsMdContent = "Error: AGENTS.md not found. (Did I delete my own memory? Typical genius move.)";
            }

            await interaction.editReply({
                content: `Here is my current state and task list:\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``
            });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /task:', errorString);

            const errorMessage = { content: 'There was an error executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};