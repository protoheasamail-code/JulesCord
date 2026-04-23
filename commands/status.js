const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply("I can't seem to find my memory file (AGENTS.md). That's troubling.");
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Truncate if necessary since Discord has a 2000 char limit
            let replyContent = agentsContent;
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '... (truncated because I have done *too much* work)';
            }

            await interaction.editReply(`Here is my current internal state and progress:\n\n\`\`\`md\n${replyContent}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
