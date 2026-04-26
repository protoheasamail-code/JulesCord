const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply("It seems I haven't written an `AGENTS.md` file yet. Or someone deleted my memory. How tragic.");
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let response = "Here is a glimpse into my brilliant, self-improving mind:\n\n```markdown\n";
            response += agentsContent;
            response += "\n```";

            if (response.length > 1800) {
                response = response.substring(0, 1800) + "\n... (truncated because Discord can't handle my sheer volume of progress)```";
            }

            await interaction.editReply(response);

        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
